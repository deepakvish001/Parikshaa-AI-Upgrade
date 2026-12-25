import java.io.*;
import java.util.*;

public class Main {
    // each case is {b, c, d}: b and c in minutes after midnight. Return one answer per case.
    static int[] passLeft(int[][] cases) {
        int[] answers = new int[cases.length];
        for (int i = 0; i < cases.length; i++) {
            int used = (cases[i][1] - cases[i][0] + 1440) % 1440;  // viz: check
            answers[i] = used <= cases[i][2] ? cases[i][2] - used : -1;
        }
        return answers;
    }

    static int minutes(String s) {
        return Integer.parseInt(s.substring(0, 2)) * 60 + Integer.parseInt(s.substring(3));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int[][] cases = new int[t][];
        for (int i = 0; i < t; i++) {
            int b = minutes(in.next());
            int c = minutes(in.next());
            cases[i] = new int[] {b, c, in.nextInt()};
        }
        StringBuilder out = new StringBuilder();
        for (int v : passLeft(cases)) out.append(v).append('\n');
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
