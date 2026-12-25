import java.io.*;
import java.util.*;

public class Main {
    // visits[i] = {l, r, company}. Return the number of rival pairs that meet.
    static long rivalPairs(int[][] visits) {
        int n = visits.length;
        int[][] events = new int[2 * n][];
        for (int i = 0; i < n; i++) {
            events[2 * i] = new int[] {visits[i][0], 1, visits[i][2]};
            events[2 * i + 1] = new int[] {visits[i][1], -1, visits[i][2]};
        }
        Arrays.sort(events, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int[] same = new int[n + 1];
        long pairs = 0;
        int inside = 0;
        for (int[] e : events) {
            if (e[1] == 1) pairs += inside - same[e[2]];  // viz: enter
            inside += e[1];
            same[e[2]] += e[1];
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] visits = new int[n][3];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < 3; j++) visits[i][j] = in.nextInt();
        }
        System.out.println(rivalPairs(visits));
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
