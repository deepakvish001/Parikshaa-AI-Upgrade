import java.io.*;
import java.util.*;

public class Main {
    // drills[i], minutes[i], results[i] describe attempt i. Return {cleared, penalty}.
    static long[] drillScore(long f, int[] minutes, int[] drills, String[] results) {
        HashMap<Integer, Integer> fails = new HashMap<>();
        HashSet<Integer> cleared = new HashSet<>();
        long total = 0;
        for (int i = 0; i < minutes.length; i++) {
            if (!cleared.contains(drills[i])) {  // viz: read
                if (results[i].equals("FAIL")) {
                    fails.merge(drills[i], 1, Integer::sum);
                } else if (results[i].equals("PASS")) {
                    cleared.add(drills[i]);
                    total += minutes[i] + f * fails.getOrDefault(drills[i], 0);
                }
            }
        }
        return new long[] {cleared.size(), total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long f = in.nextLong();
            int[] minutes = new int[n];
            int[] drills = new int[n];
            String[] results = new String[n];
            for (int i = 0; i < n; i++) {
                minutes[i] = in.nextInt();
                drills[i] = in.nextInt();
                results[i] = in.next();
            }
            long[] answer = drillScore(f, minutes, drills, results);
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
