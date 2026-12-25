import java.io.*;
import java.util.*;

public class Main {
    // Return {how many tokens were never called, the smallest of them or -1}.
    static int[] neverCalled(int n, int[] calls) {
        TreeSet<Integer> seen = new TreeSet<>();
        for (int x : calls) {
            if (x >= 1 && x <= n) {  // viz: add
                seen.add(x);
            }
        }
        int first = 1;
        while (seen.contains(first)) {
            first++;  // viz: walk
        }
        return new int[] {n - seen.size(), first <= n ? first : -1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int m = in.nextInt();
            int[] calls = new int[m];
            for (int i = 0; i < m; i++) calls[i] = in.nextInt();
            int[] answer = neverCalled(n, calls);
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
